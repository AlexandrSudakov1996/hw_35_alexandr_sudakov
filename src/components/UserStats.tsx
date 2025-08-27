import { useDispatch, useSelector } from "react-redux";
import {counterActions} from "../redux/slices/counterSlice.ts";
import type {RootState} from "../redux/store.ts";

const UserStats = () => {
    const dispatch = useDispatch();
    const followers = useSelector((state: RootState) => state.counter.followers);
    const subscribers = useSelector((state: RootState) => state.counter.subscribers);
    const avatar = useSelector((state: RootState) => state.user.avatar)

    return (
        <div className="user-stats">
            <img src={avatar} alt="User Avatar" className="stats-avatar" />
            <div className="stats">
                <div
                    className="fol"
                    onClick={() => dispatch(counterActions.incrementFollowers())}
                    onContextMenu={(e) => {
                        e.preventDefault()
                        dispatch(counterActions.decrementFollowers())
                    }}
                >
                    Followers: {followers}
                </div>

                <div
                    className="sub"
                    onClick={() => dispatch(counterActions.incrementSubscribers())}
                    onContextMenu={(e) => {
                        e.preventDefault()
                        dispatch(counterActions.decrementSubscribers())
                    }}
                >
                    Subscribers: {subscribers}
                </div>
            </div>
        </div>)

};

export default UserStats;