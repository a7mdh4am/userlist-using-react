import { use, useState } from "react";
import { users } from "../data/users";
import UserCard from "./UserCard";

const UsersList = () => {
    const [usersList, setUsersList] = useState(users);
    const [isSearched, setIsSearched] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const resetSearch = () => {
        setUsersList(users);
        setIsSearched(false);
        setSearchQuery("");
    };

    const onSearch = (query) => {
        setUsersList(users.filter((user) => user.username.includes(query) || user.email.includes(query)));
        setIsSearched(!isSearched);
    };
    return (
        <div className="container">
            <h1 className="mb-4 mt-4">Users</h1>
            <div className="searchContainer mb-4 d-flex">
                <input type="text" placeholder="Search by username or email" className="form-control me-2" value={searchQuery} onChange={(e) => {setSearchQuery(e.target.value)}} onKeyDown={(e) => {if (e.key === "Enter") {isSearched ? resetSearch() : onSearch(searchQuery)}}}/>
                <button className="btn btn-primary" onClick={() => {isSearched ? resetSearch() : onSearch(searchQuery)}}>
                    {isSearched ? "Reset" : "Search"}
                </button>
            </div>
            <div className="row" style={{maxHeight: "85vh", overflowY: "scroll"}}>
                {usersList.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
};

export default UsersList;