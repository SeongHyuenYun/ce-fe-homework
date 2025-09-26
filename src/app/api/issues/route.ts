import { NextResponse } from "next/server";
import { octokit } from "@/utils/octokit";

export async function GET() {
    const response = await octokit.request('GET /repos/{owner}/{repo}/issues', {
        owner: process.env.NEXT_PUBLIC_OWNER,
        repo: process.env.NEXT_PUBLIC_REPO,
        headers: {
            'X-GitHub-Api-Version': '2022-11-28'
        }
    })
    return NextResponse.json(response.data)
}