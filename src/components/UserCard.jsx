const UserCard = ({ user }) => {
    const { image, username, email, role, phone, birthDate } = user;
    return (
        <div className="col-md-4" key={user.id}>
            <div className="card mb-4">
                <div className="card-body text-center">
                    <img className="avatar img-fluid rounded-circle" style={{display: "block", justifySelf: "center"}} src={image} alt="user Image" />
                    <p className="badge badge-pill" style={{backgroundColor: role === "admin" ? "red" : role === "moderator" ? "yellow" : "green"}}>{role}</p>
                    <h5 className="card-title">{username}</h5>
                    <p className="card-text">{email}</p>
                    <p className="card-text">{phone}</p>
                    <p className="card-text">{birthDate}</p>
                </div>
            </div>
        </div>
    );
};

export default UserCard;