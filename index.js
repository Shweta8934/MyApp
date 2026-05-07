/**
 * @format
 */

import { AppRegistry } from 'react-native';
import { enableScreens } from 'react-native-screens';
import App from './src/App';

enableScreens();
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
