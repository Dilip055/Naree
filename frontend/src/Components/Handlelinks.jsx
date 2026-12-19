export const ShowLogin = ({ children }) => {
    if (localStorage.getItem("token") !== null) {
        return children;
    } else {
        return null;
    }
};

export const ShowSignup = ({ children }) => {
    if (localStorage.getItem("token") === null) {
        return children;
    } else {
        return null;
    }
};
