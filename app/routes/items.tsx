import { supabase } from "~/utils/supabase";
import type { Route } from "./+types/items";


export async function loader() {
    const { data, error } = await supabase.from("items").select("*");
    if(error){
        return { error: error.message };
    }
    return {items: data, error}
}


const items = ({ loaderData: {items} }: Route.ComponentProps) => {
  console.log(items)
  
    return (
    <div>items</div>
  )
}

export default items