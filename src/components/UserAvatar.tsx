
import { userActions } from '../redux/slices/userSlice';
import {useAppDispatch, useAppSelector} from "../redux/hooks.ts";

const UserAvatar = () => {
    const dispatch = useAppDispatch();
    const { avatar, name } = useAppSelector(state => state.user);

    const handleChange = () => {
        const newUrl = prompt('Enter new avatar url');
        if (newUrl) dispatch(userActions.changeAvatar(newUrl));
    };

    return (
        <img
            src={avatar}
            alt={name}
            className="user-avatar"
            onClick={handleChange}
        />
    );
};

export default UserAvatar;