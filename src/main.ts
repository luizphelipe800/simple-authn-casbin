import { newEnforcer } from 'casbin'
import path from 'path'


async function main() {
    const enforcer = await newEnforcer(path.join(__dirname, 'authn', 'model.conf'), path.join(__dirname, 'authn', 'policy.csv'));

    const permissions = await enforcer.getImplicitPermissionsForUser('admin');
    console.log({ permissions: permissions.map(([, , resource, action]) => `${resource}:${action}`) });

    const permitted = await enforcer.enforce('viewer', '', 'contract.contracts', 'write')
    console.log({ permitted });
}

main()