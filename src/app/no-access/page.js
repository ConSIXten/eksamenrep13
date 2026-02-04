import Link from "next/link";

export default function NoAccess() {
    return (
        <>
            <h1 className="text-red-400 uppercase text-8xl"> Ingen Adgang </h1>
            <p className="my-8">Du skal logge ind</p>
            <Link href="/login">Log ind</Link>
        </>
    );
}