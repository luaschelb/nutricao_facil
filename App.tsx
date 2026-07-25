import "react-native-gesture-handler";
import Navigation from './Navigation';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import DatabaseInit from './database/database-init';

export default function App() {
  let db = new DatabaseInit();
  console.log("initialize database");

  return (
    <SafeAreaProvider>
      <Navigation />
    </SafeAreaProvider>
  );
}

