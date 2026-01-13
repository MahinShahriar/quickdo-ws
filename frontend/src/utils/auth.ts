import axios from "axios";
import {BASE_URL, getHeaders} from "./quickdo";


export interface UserInfo {
    name: string;
    email: string;
    full_name: string;
    roles: string[];
    team?: string;
}

// ? FETCH CURRENT USER INFO
export const fetchCurrentUser = async (): Promise<UserInfo> => {
    try {
        const response = await axios.get(
            `${BASE_URL}/api/method/quickdo.api.get_current_user_info`,
            {
                headers: getHeaders(),
            }
        );
        return response.data.message.data; // ? RETURN THE API RESPONSE DATA
    } catch (error) {
        console.error("Error fetching current user info:", error);
        throw error; // Re-throw the error for further handling
    }
};

// Check if user has a specific role
export const hasRole = (userRoles: string[], roleName: string): boolean => {
    return userRoles.includes(roleName);
};

// Check if user is Team Leader , `TeamLead${team}`
export const isTeamLeader = (userRoles: string[], team: string): boolean => {
    return hasRole(userRoles, `Team Lead ${team}`);
};

// Check if user is Team Member   , `TeamMem${team}`
export const isTeamMember = (userRoles: string[], team: string): boolean => {
    console.log("Checking Team Member Role:", `Team Mem ${team}`,"in", userRoles);
    return hasRole(userRoles, `Team Mem ${team}`);
};

// Check if user is Administrator
export const isAdministrator = (userRoles: string[]): boolean => {
    return hasRole(userRoles, "Administrator");
};