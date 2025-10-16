import AsyncStorage from '@react-native-async-storage/async-storage';

async function storeUserToken(token) {
  try {
    await AsyncStorage.setItem('userToken', token);
  } catch (e) {
    console.error('Failed to save the token.', e);
  }
}

async function getUserToken() {
  try {
    const token = await AsyncStorage.getItem('userToken');
    return token;
  } catch (e) {
    console.error('Failed to fetch the token.', e);
  }
}

async function removeUserToken() {
  try {
    await AsyncStorage.removeItem('userToken');
  } catch (e) {
    console.error('Failed to remove the token.', e);
  }
}

