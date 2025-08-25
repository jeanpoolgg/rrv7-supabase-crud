import { Form, redirect, type ActionFunctionArgs } from "react-router"
import { supabase } from "~/utils/supabase";


export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;

  if (!title || !description) {
    return { error: "Title and content are required" };
  }

  const { error } = await supabase.from("items").insert({ title, description });

  if (error) {
    return { error: error.message }
  }

  return redirect("/")
}

const newItem = () => {
  return (
    <>
      <title>Very cool app</title>
      <meta property="og:title" content="Very cool app" />
      <meta
        name="description"
        content="This app is the best"
      />
      <div>
        <h2>Create New Item</h2>
        <Form method="post">
          <div>
            <label>Title</label>
            <input type="text" name="title" required />
          </div>

          <div>
            <label>Description</label>
            <textarea name="description" required />
          </div>
          <button type="submit">
            Create Item
          </button>
        </Form>
      </div>
    </>
  )
}

export default newItem