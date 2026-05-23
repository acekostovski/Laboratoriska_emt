import { Navigate } from "react-router";
import useAuth from "../../../hooks/useAuth";

const AdminRoute = ({ children }: any) => {
    const { isLoggedIn, user } = useAuth();

    const isAdmin =
        user?.roles?.includes("ROLE_ADMIN");

    if (!isLoggedIn || !isAdmin) {
        return <Navigate to="/" />;
    }

    return children;
};

export default AdminRoute;