import { registerRootComponent } from 'expo';
import App from './App';

// Use an explicit workspace entrypoint; do not rely on nested node_modules paths.
registerRootComponent(App);
