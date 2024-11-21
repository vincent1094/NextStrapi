export default async function Page() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts'
  //   , {
  //   next: {
  //     revalidate: 30,
  //   }
  // }
);
  const data = await response.json();
  console.log(data);
  return (
    <main>
      <h1>Blog</h1>
    {data.map((post) => 
    // eslint-disable-next-line react/jsx-key
    (<p>{post.title}</p>)
    )}
    <p>post</p>
    </main>
  );
}

export const revalidate = 30;