//denne side er som udgangspunkt beskyttet via middleware i proxy.js som ligger i src

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function page() {

    //hvis du kommer forbi proxy middleware og ikke har cookie med accessToken, 
    // så bliver du redirected til no-access, som ekstra beskyttelse

    const cookieStore = await cookies();
    if (!cookieStore.has('accessToken')) return redirect('/no-access');

    

    return (
        <>
        <main>
            <h1>Dette er en super hemmelig side</h1>
            <p>der er meget hemmelig information:</p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium eveniet molestiae numquam, eum impedit doloremque perferendis ut fuga facere ipsum libero dignissimos sunt sed doloribus. Voluptatem dolores consequatur pariatur repellendus sequi earum ut fugiat quo eaque vero quibusdam tempora excepturi vitae, magni sunt quos reprehenderit dolore! Delectus amet repellat suscipit, sequi repudiandae voluptatum, esse vitae quos, eligendi ad iure sapiente maiores similique! Expedita eveniet laudantium dignissimos vel inventore eligendi mollitia tempore neque, corporis, aliquam impedit molestiae, aut delectus odit cum beatae sapiente error id. Omnis molestias numquam incidunt nobis, corrupti animi odit ipsum possimus, quia soluta velit, repudiandae quaerat voluptate ipsam aut exercitationem explicabo eius nulla distinctio at rem quae quas? Numquam quibusdam enim nihil facere recusandae voluptas, est optio, dicta earum expedita itaque, aliquid nulla cum! Dolor error quos quibusdam alias cupiditate sequi suscipit corporis, sit dolorem sed. Dignissimos explicabo nostrum inventore! Adipisci doloremque ex, facere cupiditate asperiores, sint, quaerat aliquid nisi numquam explicabo enim est error dolor. Quibusdam, mollitia perferendis. Non minus, placeat harum facilis deserunt officiis temporibus ipsum cumque corrupti maxime similique quasi adipisci suscipit cupiditate dolorum nihil aperiam iure architecto voluptatum hic nobis, repudiandae nam. Laborum incidunt repellat explicabo vitae quasi suscipit omnis, maxime sed ratione.
            </p>
        </main>

        </>
    );
}