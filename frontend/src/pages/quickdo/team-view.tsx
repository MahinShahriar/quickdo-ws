"use client"

import { useEffect, useState } from "react"
import CreateQuickDo from "@/components/ui/create-quickdo"
import type { DashboardProps } from "@/types/Common"
import { toast } from "sonner"
import { addQuickDo, deleteQuickDo, fetchQuickDos, updateQuickDo } from "@/utils/quickdo"
import { fetchCategoryList, fetchUserList } from "@/utils/quickdo-category"  // ? IMPORT FETCH USER LIST
import { fetchCurrentUser, isTeamLeader as CheckIsTeamLeader, isTeamMember as CheckIsTeamMember} from "@/utils/auth" // ? IMPORT USER UTILITIES
import Filters from "@/components/layout/filters"
import Sort from "@/components/layout/sort"
import QuickdoList from "@/components/layout/quickdo-list"
import Navbar from "@/components/layout/navbar"
import Sidebar from "@/components/layout/sidebar"
import {
    useStatusFilterData,
    createFilterHandler,
    createClearFiltersHandler,
    getFormattedDate, // Import getFormattedDate
} from "@/utils/filter-utils"



const TeamView = (props: DashboardProps) => {
    // ? HOOKS
    const jsDate = new Date()
    // ? Use getFormattedDate for consistency with filter-utils
    const todayDate = getFormattedDate(jsDate)
    const defaultFilter = [["date", "in", [todayDate,""]]]
    const [currentSort, setCurrentSort] = useState("creation")
    const [currentSortDirection, setCurrentSortDirection] = useState("desc")
    const [filters, setFilters] = useState<any[]>(defaultFilter)
    const [initialLoading, setInitialLoading] = useState(true)
    const [refreshState, setRefreshState] = useState(true)
    const [getAllCategories, setGetAllCategories] = useState<any[]>([])
    const [getAllUsers, setGetAllUsers] = useState<any[]>([])
    const [allTodoData, setAllTodoData] = useState<any[]>([])
    const [team, setTeam] = useState("")
    
    const [isTeamLeader, setIsTeamLeader] = useState(false) // Replace with actual logic to determine if the user is a team leader
    const [isTeamMember, setIsTeamMember] = useState(false) // Replace with actual logic to determine if the user is a team member
    
    // ? DYNAMIC HANDLE FILTERS FUNCTION - PASS DEFAULT FILTER
    const handleFilters = createFilterHandler(setFilters, defaultFilter)
    // ? HANDLE CLEAR FILTERS
    const handleClearFilters = createClearFiltersHandler(setFilters, defaultFilter)
    // ? USE EFFECT ON FILTERS AND SORT CHANGES
    useEffect(() => {
        setRefreshState(true)
    }, [filters, currentSort, currentSortDirection])

    // Fetch current user and roles on mount
    useEffect(() => {
        const loadUserInfo = async () => {
            try {
                const user = await fetchCurrentUser();
                const userTeam = user.team || ""
                setTeam(userTeam)
                console.log("User Team:", userTeam);
                setIsTeamLeader(CheckIsTeamLeader(user.roles || [], userTeam)) // Adjust "Team" as needed
                setIsTeamMember(CheckIsTeamMember(user.roles || [], userTeam)) // Adjust "Team" as needed
            } catch (error) {
                console.error("Error loading user info:", error)
                toast.error("Failed to load user information")
            }
        }
        loadUserInfo()
    }, [])

    
    // ? FETCH DATA ON REFRESH STATE CHANGES
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [quickDos, categories, users] = await Promise.all([
                    // total tasks if team 
                    fetchQuickDos(filters, currentSort, currentSortDirection, team),
                    fetchCategoryList(),
                    fetchUserList(`Team Mem ${team}`), // `TeamMem${team}` custom set user list with role filter

                ])
                setAllTodoData(quickDos)
                setGetAllCategories(categories)
                setGetAllUsers(users) // custom set user list
            } catch (error) {
                console.error(error)
                toast.error("There Was A Problem Loading Data!")
            } finally {
                setInitialLoading(false)
                handleRefreshState(false)
            }
        }
        if (refreshState) {
            fetchData()
        }
    }, [refreshState, team])

    // ? UPDATE AN EXISTING QUICKDO HANDLER
    const handleUpdateQuickDo = async (data: any) => {
        try {
            await updateQuickDo({ ...data, doctype: "QuickDo" })
            handleRefreshState(true)
            toast.success("QuickDo Updated!")
        } catch (error) {
            console.error("Error Updating QuickDo:", error)
            toast.error("Problem Updating QuickDo!")
        }
    }

    // ? ADD A NEW QUICKDO HANDLER
    const handleAddQuickDo = async (data: any) => {
        try {
            await addQuickDo({ ...data, team:team, doctype: "QuickDo" })
            handleRefreshState(true)
            toast.success("QuickDo Created!")
        } catch (error) {
            console.error("Error Adding QuickDo:", error)
            toast.error("Problem Adding QuickDo!")
        }
    }

    // ? DELETE TODO HANDLER
    const handleDeleteTodo = async (id: string) => {
        try {
            await deleteQuickDo(id)
            handleRefreshState(true)
            toast.success("QuickDo Deleted!")
        } catch (error) {
            console.error("Error Deleting QuickDo:", error)
            toast.error("Problem Deleting QuickDo!")
        }
    }

    // ? UPDATE REFRESH STATE
    const handleRefreshState = (state: boolean) => setRefreshState(state)

    return (
        <>
            {/* NAVBAR */}
            <Navbar />
            {/* SIDEBAR */}
            <Sidebar />
            {/* DASHBOARD CONTAINER */}
            {!team && (
                <div className="w-full flex justify-center items-center mt-10 text-base font-medium text-gray-700">
                    You are not in any Team
                </div>
            )}
            {team && (
            <div className="dashboard-container sm:ml-[60px] w-full sm:w-[calc(100dvw_-_60px)] mt-[134px] sm:mt-0 sm:h-[calc(100dvh_-_61px)] overflow-y-scroll">
                {/* CREATE TODO */}
                
                {isTeamLeader && (
                    <div className="create-todo-container">
                        <CreateQuickDo handleNewToDo={handleAddQuickDo} allCategories={getAllCategories} allUsers={getAllUsers}/>
                    </div>
                    )}
                {/* DASHBOARD */}
                <div className="dashboard-list-view-container">
                    {/* UTILS BAR */}
                    <div className="utils-container flex justify-start gap-5 py-1 px-4 sm:px-5">
                        {/* FILTERS */}
                        <Filters
                            filters={filters}
                            useStatusFilterData={useStatusFilterData}
                            getAllCategories={getAllCategories}
                            handleFilters={handleFilters}
                            handleClearFilters={handleClearFilters}
                            setRefreshState={setRefreshState}
                            defaultFilter={defaultFilter}
                        />
                        {/* SORT */}
                        <Sort
                            currentSort={currentSort}
                            currentSortDirection={currentSortDirection}
                            setCurrentSort={setCurrentSort}
                            setCurrentSortDirection={setCurrentSortDirection}
                            setRefreshState={setRefreshState}
                        />
                    </div>
                    {/* LIST VIEW */}
                    {/* Only list tasks for specific roles example: frappe, Lfrappe*/}
                    {(isTeamLeader || isTeamMember) && (
                        <QuickdoList
                            allTodoData={allTodoData}
                            getAllCategories={getAllCategories}
                            initialLoading={initialLoading}
                            handleUpdateQuickDo={handleUpdateQuickDo}
                            handleDeleteTodo={handleDeleteTodo}
                        /> )}
                </div>
                {/* LOADING ANIMATION */}
                {initialLoading && (
                    <div className="loader-container absolute w-[100dvw] h-[100dvh] left-0 top-0 flex justify-center items-center">
                        <div className="loader"></div>
                    </div>
                )}
            </div> )} 
        </>
    )
}

export default TeamView;
