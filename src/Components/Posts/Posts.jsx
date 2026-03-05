import axios from "axios";
import { useContext } from "react";
import CardPost from "../Shared/cardPost/CardPost";
import Loading from "../Shared/loading/Loading";
import { useQuery } from "@tanstack/react-query";
import { tokenContext } from "../../context/tokenContext";
import { BaseUrl } from "../../env/env.enviroment";

export default function Posts() {
  let { userToken } = useContext(tokenContext);
  // let [postList, setPost] = useState([]);
  // let [isLoading, setIsLoading] = useState(false);

  async function getAllPosts() {
    let { data } = await axios.get(
      `${BaseUrl}posts?limit=10`,
      {
        headers: {
          'Authorization': `Bearer ${userToken}`,
        },
      },
    );
    return data.data;
  }

  let { data, isLoading, isError } = useQuery({
    queryFn: getAllPosts,
    queryKey: ["posts"],
  });
  console.log("data", data);

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return (
      <p className="text-red-500">
        Error loading post detailsThere is an error...
      </p>
    );
  }

  return (
    <>
      {data.posts.map((post) => {
        return (
          <>
            <CardPost key={post.id} post={post} />
          </>
        );
      })}
    </>
  );
}
