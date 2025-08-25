import { supabase } from "~/utils/supabase";
import type { Route } from "./+types/item"
import { Form, redirect, type ActionFunctionArgs } from "react-router";

export async function loader({ params }: Route.LoaderArgs) {
    const { id } = params;

    if (!id) {
        return { error: "No item found." }
    }

    const { data, error } = await supabase.from("items").select("*").eq("id", id).single();

    return {
        item: data,
        error
    }

}


export async function action({ request, params }: ActionFunctionArgs) {
    const formData = await request.formData();
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;

    const intent = formData.get("intent");

    if (intent === "delete") {
        const { error } = await supabase.from("items").delete().eq("id", params.id);
        if (error) {
            return { error: error.message }
        }
        return redirect("/");
    } else if (intent === "update") {
        const { error } = await supabase.from("items").update({ title, description }).eq("id", params.id);
        if (error) {
            return { error: error.message }
        }
        return { updated: true };
    }
    return {}

}

const item = ({ loaderData: { item }, actionData, params }: Route.ComponentProps) => {

    return (
        <>
            <title>{`Item ${params.id}`}</title>
            <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6">

                <h2 className="text-2xl font-bold text-indigo-600 mb-6 text-center">Edit Item</h2>
                <Form method="post" className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input
                            type="text"
                            name="title"
                            required
                            defaultValue={item.title}
                            className="border w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 p-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            name="description"
                            required
                            defaultValue={item.description}
                            className="border w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 p-2 h-28"
                        ></textarea>
                    </div>

                    <div className="flex justify-between gap-12">
                        <button
                            type="submit"
                            name="intent"
                            value="update"
                            className="w-full cursor-pointer bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Update Item
                        </button>
                        <button
                            type="submit"
                            name="intent"
                            value="delete"
                            className="w-full cursor-pointer bg-red-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
                        >
                            Delete Item
                        </button>
                    </div>
                </Form>
                {
                    actionData?.updated && <div className="bg-green-200 text-green-800 p-3 mt-5 rounded">Item updated successfully"</div>
                }

            </div>
        </>
    )
}

export default item