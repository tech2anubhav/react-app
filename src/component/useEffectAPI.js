import { useEffect, useState } from "react";

export default function UseEffectAPI(props) {
  console.log("value-->", props);

  const [posts, setPosts] = useState([]);
  const [testUseEffect, setTestUseEffect] = useState(false);

  async function fetchJson() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const res = await response.json();

    setPosts(res);
  }

  useEffect(() => {
    fetchJson();
  }, []);

  return (
    <div>
      <h1>{props.heading}</h1>
      <div>
        {posts.map((post, index) => (
          <>
            <h2>{post.id}</h2>
            <p>{post.title}</p>
          </>
        ))}
      </div>
    </div>
  );
}
