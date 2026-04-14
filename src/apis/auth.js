import { ref } from 'vue';

const isAuthenticated = ref(false); // A global stat that tracks wether a user is logged in

const userRole = ref('')//stores 'regular' or 'vip'

const login = async (username, password) => {
    //simulate a successful login 
    isAuthenticated.value = true
    userRole.value = username === 'vipUser' ? 'vip' : 'regular'
}

const logout = () => {
    isAuthenticated.value = false
    userRole.value = ''
}

const getUserRole = () => {
    return userRole.value
}

export { isAuthenticated, login, logout, getUserRole }