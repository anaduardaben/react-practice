/*Exercise: Profile card with responsive layout

Build this from scratch — no hints until you're done or stuck:


A profile card component. It should:
1. Center itself on the page (both horizontally and vertically)
2. Contain: an avatar (circle, 80x80px, grey background), a name, a role title, and two stat blocks side by side ("Posts: 42" and "Followers: 1.2k")
3. The two stat blocks should sit side by side on desktop, stack vertically on mobile (below 480px)
4. The card itself has a white background, subtle shadow, and some padding
Plain HTML + CSS only, no frameworks. Create a new file wherever feels natural.

Success criteria:

Card is centered with flexbox or grid (not margin: auto on a fixed width)
Stats use flexbox with flex-direction that changes at the breakpoint
Avatar is a circle using border-radius
No hardcoded pixel positions*/
type ProfileProps = {
  name: string;
  role: string;
  posts: number;
  followers: number;
};
import "./Profile.css";
const cbn = "profile";
const Profile = ({ name, role, posts, followers }: ProfileProps) => {
  return (
    <div className={cbn}>
      <div className={`${cbn}__header`}>
        <div>
          <div className={`${cbn}__avatar`}>
            <img
              className={`${cbn}__avatar-img`}
              src="https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=250"
              alt="Avatar"
            />
          </div>
        </div>
        <div>
          <h2 className={`${cbn}__name`}>{name}</h2>
          <p className={`${cbn}__role`}>{role}</p>
        </div>
      </div>
      <div>
        <div>
          <p>Posts: {posts}</p>
        </div>
        <div>
          <p>Followers: {followers}</p>
        </div>
      </div>
    </div>
  );
};
export default Profile;
