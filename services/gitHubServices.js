async function postPRComment(octokit,payload,body) {
    try {
        await octokit.request('POST /repos/{owner}/{repo}/issues/{issue_number}/comments', {
            owner: payload.repository.owner.login, 
            repo: payload.repository.name,
            issue_number: payload.number,
            body: body,
        });
    } catch (error) {
        console.error(error);
        throw error;
    }
}


async function getPullRequestDiff(octokit,payload){
     try {
           const { data: prDiff } = await octokit.request('GET /repos/{owner}/{repo}/pulls/{pull_number}', {
                owner: payload.repository.owner.login, 
                repo: payload.repository.name,
                pull_number: payload.number,
                mediaType: {
                    format: "diff", 
                },
            });

            console.log("--------------------------------");
            console.log(prDiff); 
            console.log("--------------------------------");

        } catch (error) {
            console.error("Error fetching diff:", error);
        }
}

module.exports = { postPRComment ,getPullRequestDiff};