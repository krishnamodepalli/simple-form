// Extracted to dist/style.css — consumers import it explicitly:
//   import '@knowhere/form-builder/styles'
// If you already have tailwind + daisyui in your project, skip this and add
//   @source "node_modules/@knowhere/form-builder/dist";
// to your own CSS instead (avoids duplicate rules).
import './lib.css'

// Public API — everything a consumer needs
export { SmartForm } from './components/form/SmartForm'
export type { FieldConfig, FieldType, SmartFormProps } from './components/form/types'
