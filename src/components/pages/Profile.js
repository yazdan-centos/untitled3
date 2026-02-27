import useAuth from "../../hooks/useAuth";

const Profile = () => {
    const { user } = useAuth();
    return (
        <>
            <h2>Profile</h2>
            <pre>{JSON.stringify(user, null, 2)}</pre>
        </>
    );
};

export default Profile;
