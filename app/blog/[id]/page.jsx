export default async function Page({params}) {
    const {id} = params;
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        next: {
            revalidate: 30,
        },
    }); 
    const data = await response.json();
  return (
    <main>
      <h1>Individual Page {id}</h1>
      <p>Response: {data.title}</p>
      <p>Body: {data.body}</p>
    </main>
  );
}

export async function generateStaticParams() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    return data.map((post) => ({
        id : String(post.id)
    }));
}

export const dynamicParams = false;