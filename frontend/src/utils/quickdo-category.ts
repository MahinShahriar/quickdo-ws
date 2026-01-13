import axios from 'axios';

// ? DEFINE BASE URL AND AUTH TOKEN FROM ENVIRONMENT VARIABLES OR FALLBACKS
const BASE_URL = import.meta.env.VITE_BASE_URL || window.location.origin;
const AUTH_TOKEN = import.meta.env.VITE_AUTH_TOKEN || null;

// ? GENERATE THE HEADERS FOR AUTHORIZATION ONCE
const getHeaders = () => ({
    Authorization: AUTH_TOKEN, // ? ADD AUTHORIZATION HEADER
    "X-Frappe-CSRF-Token": window.csrf_token,  // ?ADD CSRF TOKEN FROM WINDOW OBJECT
});

// ? CATEGORY SERVICE API FUNCTION
export const fetchCategoryList = async () => {
    try {
        const response = await axios.get(
            `${BASE_URL}/api/method/frappe.client.get_list?doctype=QuickDo Category&fields=["category"]`,
            {
                headers: getHeaders(),
            }
        );

        // ? Return data if available
        return response.data.message || [];
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw new Error("There was a problem while loading Categories!");
    }
};

// Fetch user list using custom QuickDo API , filter role optional
export const fetchUserList = async (roleFilter: string | null = null ) => {
    try {
        const response = await axios.get(
            `${BASE_URL}/api/method/quickdo.api.get_all_users${roleFilter ? `?role_profile=${roleFilter}` : ''}`,
            {
                headers: getHeaders(),
            }
        );
        // timeout for 2 seconds
        await new Promise(resolve => setTimeout(resolve, 2000));
        

        // ? Return data from nested response structure
        return response.data.message?.data || [];
    } catch (error) {
        console.error("Error fetching users:", error);
        throw new Error("There was a problem while loading Users!");
    }
};