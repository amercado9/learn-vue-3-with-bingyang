import { ref } from 'vue';

const isAuthenticated = ref(false); // A global stat that tracks wether a user is logged in

const login = async (username, password) => {
    //simulate a successful login 
    isAuthenticated.value = true
}

const logout = () => {
    isAuthenticated.value = false
}

export { isAuthenticated, login, logout }