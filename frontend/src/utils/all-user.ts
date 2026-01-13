import axios from 'axios';


// ? DEFINE BASE URL AND AUTH TOKEN FROM ENVIRONMENT VARIABLES OR FALLBACKS
const BASE_URL = import.meta.env.VITE_BASE_URL || window.location.origin;
const AUTH_TOKEN = import.meta.env.VITE_AUTH_TOKEN || null;

const getHeaders = () => ({
    Authorization: AUTH_TOKEN, // ? ADD AUTHORIZATION HEADER
    "X-Frappe-CSRF-Token": window.csrf_token,  // ?ADD CSRF TOKEN FROM WINDOW OBJECT
});

// fetch all the users
export const fetchAllUsers = async () => {
    try {
        const response = await axios.get('/api/method/frappe.core.doctype.user.user.get_users', {
            params: {
                limit_page_length: 100, // ? LIMIT TO 100 USERS
                fields: '["name"]' // ? FETCH NAME
            },
            headers: getHeaders()
        });

        return response.data.message || [];
    } catch (error) {
        console.error("Error fetching users:", error);
        throw new Error("There was a problem while loading Users!");
    }
};