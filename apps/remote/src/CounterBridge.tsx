import { createBridgeComponent } from '@module-federation/bridge-react/v19'
import Counter from './Counter'

export default createBridgeComponent({
  rootComponent: Counter,
})
