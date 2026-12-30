import { registerRootComponent } from 'expo';
import WelcomeFlow from './src/WelcomeFlow';

// Use an explicit workspace entrypoint; do not rely on nested node_modules paths.
registerRootComponent(WelcomeFlow);
