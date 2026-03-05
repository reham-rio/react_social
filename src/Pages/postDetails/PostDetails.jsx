import axios from "axios";
import { useContext, useState } from "react";
import CardPost from "../../Components/Shared/cardPost/CardPost";
import { useQuery } from "@tanstack/react-query";
import { tokenContext } from "../../context/tokenContext";
import Loading from "../../Components/Shared/loading/Loading";
import { BaseUrl } from "../../env/env.enviroment";
import { useParams } from "react-router-dom";

export default function PostDetails() {
  let { userToken } = useContext(tokenContext);
  let { postDetails, setPostDetails } = useState({});
  let { postId } = useParams();
  

  async function getSinglePost() {
    let { data } = await axios.get(
      `${BaseUrl}posts/${postId}/comments?page=1&limit=10`,
      {
        headers: {
          'Authorization': `Bearer ${userToken}`,
        },
      },
    );
    return data.data;
  }

  let { data, isLoading, isError } = useQuery({
    queryFn: getSinglePost,
    queryKey: ["singlePost"],
    select: (data) => data.post,
  });
  console.log("singlepost", data?.post);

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
    <div>
      <CardPost isDetails={true} post={data} />
    </div>
  );
}
