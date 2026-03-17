import { composeConfig } from '@infra-x/eslint-config'

export default composeConfig({
   typescript: { tsconfigRootDir: import.meta.dirname },
})
