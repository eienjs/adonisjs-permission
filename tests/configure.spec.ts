import type { FileSystem } from '@japa/file-system';
import { readdir } from 'node:fs/promises';
import Configure from '@adonisjs/core/commands/configure';
import { IgnitorFactory } from '@adonisjs/core/factories';
import { test } from '@japa/runner';
import { configure } from '../configure.js';

const ADONISRC_TEMPLATE = `import { defineConfig } from '@adonisjs/core/app'

export default defineConfig({
  commands: [],
  providers: [],
})
`;

const KERNEL_TEMPLATE = `import router from '@adonisjs/core/services/router'

export const middleware = router.named({})
`;

async function runConfigure(fs: FileSystem, flags: string[]): Promise<void> {
  await fs.createJson('package.json', {
    name: 'test-app',
    type: 'module',
  });
  await fs.createJson('tsconfig.json', {
    compilerOptions: {},
  });
  await fs.create('adonisrc.ts', ADONISRC_TEMPLATE);
  await fs.create('start/kernel.ts', KERNEL_TEMPLATE);

  const ignitor = new IgnitorFactory()
    .withCoreProviders()
    .withCoreConfig()
    .create(fs.baseUrl);

  const app = ignitor.createApp('console');
  await app.init();
  await app.boot();

  try {
    const ace = await app.container.make('ace');
    ace.ui.switchMode('raw');

    const command = await ace.create(Configure, ['@eienjs/adonisjs-permission', ...flags]);
    await configure(command);
  } finally {
    await app.terminate();
  }
}

async function listMigrations(fs: FileSystem): Promise<string[]> {
  try {
    return await readdir(new URL('database/migrations/', fs.baseUrl));
  } catch {
    return [];
  }
}

test.group('Configure hook', () => {
  test('scaffolds default files, migrations, rc updates, and middlewares with --defaults', async ({ assert, fs }) => {
    await runConfigure(fs, ['--defaults']);

    await assert.fileExists('config/permissions.ts');
    await assert.fileExists('app/models/role.ts');
    await assert.fileExists('app/models/permission.ts');

    const configContent = await fs.contents('config/permissions.ts');
    assert.include(configContent, 'teams: false');
    assert.include(configContent, 'enableWildcardPermission: false');

    const roleModel = await fs.contents('app/models/role.ts');
    assert.notInclude(roleModel, 'teamId');

    const rcContent = await fs.contents('adonisrc.ts');
    assert.include(rcContent, '@eienjs/adonisjs-permission/commands');
    assert.include(rcContent, '@eienjs/adonisjs-permission/providers/permissions_provider');

    const kernelContent = await fs.contents('start/kernel.ts');
    assert.include(kernelContent, 'role:');
    assert.include(kernelContent, 'permission:');
    assert.include(kernelContent, 'roleOrPermission:');

    const migrations = await listMigrations(fs);
    assert.lengthOf(migrations, 5);

    const rolesMigration = migrations.find((file) => file.endsWith('_create_roles_table.ts'));
    const modelRolesMigration = migrations.find((file) => file.endsWith('_create_model_has_roles_table.ts'));
    const modelPermissionsMigration = migrations.find((file) => file.endsWith('_create_model_has_permissions_table.ts'));

    assert.isDefined(rolesMigration);
    assert.isDefined(modelRolesMigration);
    assert.isDefined(modelPermissionsMigration);

    const rolesContent = await fs.contents(`database/migrations/${rolesMigration}`);
    assert.include(rolesContent, "table.unique(['name', 'guard_name'])");
    assert.notInclude(rolesContent, 'team_id');

    const modelRolesContent = await fs.contents(`database/migrations/${modelRolesMigration}`);
    assert.include(modelRolesContent, "table.index(['role_id', 'model_id', 'model_type'])");
    assert.notInclude(modelRolesContent, 'team_id');

    const modelPermissionsContent = await fs.contents(`database/migrations/${modelPermissionsMigration}`);
    assert.include(modelPermissionsContent, "table.index(['permission_id', 'model_id', 'model_type'])");
    assert.notInclude(modelPermissionsContent, 'team_id');
  });

  test('enables teams and wildcard columns when flags are true', async ({ assert, fs }) => {
    await runConfigure(fs, [
      '--teams',
      '--wildcard',
      '--models',
      '--migrations',
      '--middlewares',
    ]);

    const configContent = await fs.contents('config/permissions.ts');
    assert.include(configContent, 'teams: true');
    assert.include(configContent, 'enableWildcardPermission: true');

    const roleModel = await fs.contents('app/models/role.ts');
    assert.include(roleModel, 'teamId');

    const migrations = await listMigrations(fs);
    assert.lengthOf(migrations, 5);

    const rolesMigration = migrations.find((file) => file.endsWith('_create_roles_table.ts'));
    const modelRolesMigration = migrations.find((file) => file.endsWith('_create_model_has_roles_table.ts'));
    const modelPermissionsMigration = migrations.find((file) => file.endsWith('_create_model_has_permissions_table.ts'));

    assert.isDefined(rolesMigration);
    assert.isDefined(modelRolesMigration);
    assert.isDefined(modelPermissionsMigration);

    const rolesContent = await fs.contents(`database/migrations/${rolesMigration}`);
    assert.include(rolesContent, "table.string('team_id').nullable()");
    assert.include(rolesContent, "table.unique(['name', 'guard_name', 'team_id'])");

    const modelRolesContent = await fs.contents(`database/migrations/${modelRolesMigration}`);
    assert.include(modelRolesContent, "table.string('team_id').nullable()");
    assert.include(modelRolesContent, "table.index(['role_id', 'model_id', 'model_type', 'team_id'])");

    const modelPermissionsContent = await fs.contents(`database/migrations/${modelPermissionsMigration}`);
    assert.include(modelPermissionsContent, "table.string('team_id').nullable()");
    assert.include(modelPermissionsContent, "table.index(['permission_id', 'model_id', 'model_type', 'team_id'])");
  });

  test('skips models, migrations, and middlewares when negated flags are passed', async ({ assert, fs }) => {
    await runConfigure(fs, [
      '--no-teams',
      '--no-wildcard',
      '--no-models',
      '--no-migrations',
      '--no-middlewares',
    ]);

    await assert.fileExists('config/permissions.ts');
    await assert.fileNotExists('app/models/role.ts');
    await assert.fileNotExists('app/models/permission.ts');

    const configContent = await fs.contents('config/permissions.ts');
    assert.include(configContent, 'teams: false');
    assert.include(configContent, 'enableWildcardPermission: false');

    const rcContent = await fs.contents('adonisrc.ts');
    assert.include(rcContent, '@eienjs/adonisjs-permission/commands');
    assert.include(rcContent, '@eienjs/adonisjs-permission/providers/permissions_provider');

    const kernelContent = await fs.contents('start/kernel.ts');
    assert.notInclude(kernelContent, 'roleOrPermission:');

    const migrations = await listMigrations(fs);
    assert.lengthOf(migrations, 0);
  });

  test('parses string boolean flags forwarded by ace add', async ({ assert, fs }) => {
    await runConfigure(fs, [
      '--teams=false',
      '--wildcard=false',
      '--models=true',
      '--migrations=true',
      '--middlewares=true',
    ]);

    await assert.fileExists('config/permissions.ts');
    await assert.fileExists('app/models/role.ts');
    await assert.fileExists('app/models/permission.ts');

    const configContent = await fs.contents('config/permissions.ts');
    assert.include(configContent, 'teams: false');
    assert.include(configContent, 'enableWildcardPermission: false');

    const roleModel = await fs.contents('app/models/role.ts');
    assert.notInclude(roleModel, 'teamId');

    const migrations = await listMigrations(fs);
    assert.lengthOf(migrations, 5);

    const rolesMigration = migrations.find((file) => file.endsWith('_create_roles_table.ts'));
    assert.isDefined(rolesMigration);
    const rolesContent = await fs.contents(`database/migrations/${rolesMigration}`);
    assert.include(rolesContent, "table.unique(['name', 'guard_name'])");
    assert.notInclude(rolesContent, 'team_id');

    const kernelContent = await fs.contents('start/kernel.ts');
    assert.include(kernelContent, 'role:');
    assert.include(kernelContent, 'permission:');
    assert.include(kernelContent, 'roleOrPermission:');
  });
});
