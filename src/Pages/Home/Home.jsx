import Posts from "../../Components/Posts/Posts";
import CreatePost from "../../Components/Shared/createPost/CreatePost";

export default function Home() {
  return (
    <div>
      <CreatePost />
      <Posts />
    </div>
  );
}
