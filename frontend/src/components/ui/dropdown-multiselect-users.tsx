import { useEffect, useState } from "react";
import { FaCheck } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { PiUsersThreeBold, PiUsersThreeLight } from "react-icons/pi";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DropdownMultiSelectUsersProps, UserOption } from "@/types/Common";

const DropdownMultiSelectUsers = (props: DropdownMultiSelectUsersProps) => {
    const [selectedUser, setSelectedUser] = useState<UserOption | null>(props.selectedUser || null);
    const [userOptions, setUserOptions] = useState<UserOption[]>(props.allUsers || []);

    useEffect(() => {
        setUserOptions(props.allUsers || []);
    }, [props.allUsers]);

    useEffect(() => {
        setSelectedUser(props.selectedUser || null);
    }, [props.selectedUser]);

    useEffect(() => {
        props.handleUserSelect(selectedUser);
    }, [selectedUser]);

    const selectUser = (userName: string) => {
        // If clicking the same user, deselect it
        if (selectedUser?.name === userName) {
            setSelectedUser(null);
        } else {
            // Select the new user
            setSelectedUser({ name: userName });
        }
    };

    const handleClearUser = () => setSelectedUser(null);

    return (
        <div className="user-dropdown relative h-6">
            <DropdownMenu>
                <DropdownMenuTrigger className="text-2xl">
                    <PiUsersThreeLight className={`${!selectedUser ? "show" : "hidden"}`} />
                    <PiUsersThreeBold className={`${!selectedUser ? "hidden" : "show"}`} />
                </DropdownMenuTrigger>

                <DropdownMenuContent className="mr-[10px] z-[9999999] space-y-1">
                    <button
                        title="Clear User"
                        className="user w-full cursor-pointer flex select-none justify-center items-center gap-1 px-2 py-0.5 hover:bg-gray-100 rounded-md"
                        onClick={handleClearUser}
                    >
                        <IoClose className="text-xl" />
                    </button>

                    <div className="dropdown-user-item-container users-items max-h-[240px] overflow-y-auto space-y-1">
                        {userOptions.map((user, index) => (
                            <button
                                key={`${user.name}-${index}`}
                                title={user.name}
                                className={`user cursor-pointer flex select-none justify-start items-center gap-1.5 px-2 py-0.5 hover:bg-gray-100 rounded-md ${selectedUser?.name === user.name
                                    ? "bg-slate-100"
                                    : ""
                                    }`}
                                onClick={() => selectUser(user.name)}
                            >
                                <div className="bg-transparent rounded-full p-0.5 w-fit text-[10px] border border-gray-600 cursor-pointer">
                                    <FaCheck
                                        className={`${selectedUser?.name === user.name
                                            ? "opacity-1"
                                            : "opacity-0"
                                            }`}
                                    />
                                </div>
                                <div className="user-text w-[160px] text-left overflow-x-hidden whitespace-nowrap text-ellipsis">{user.name}</div>
                            </button>
                        ))}
                    </div>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
};

export default DropdownMultiSelectUsers;
