function getQueryVariable(variable){
    var query = window.location.search.substring(1);
    var vars = query.split("&");
    for (var i=0;i<vars.length;i++) {
        var pair = vars[i].split("=");
        if(pair[0] == variable){return pair[1];}
    }
    return(false);
}

function populateLogContent(id) {
    var section = document.getElementById("logsection");

    //puts content into div
    fetch("posts/" + id + ".html")
        .then((response) => {
            
            console.log(response.status);

            if(response.status == 404){
                let missingLabel = document.createElement("div");
                missingLabel.className = "flexbox";
                missingLabel.innerHTML = "<p>This post could not be loaded.</p>"
                section.append(missingLabel);
            }else{
                response.text().then((data) =>{
                    section.innerHTML = data;
                })
            }
    })

    //var header = document.getElementById("logheader");
    var title = document.getElementById("logtitle");
    var date = document.getElementById("logdate");

    //puts title and date into respective slots
    getBlogList()
    .then((posts) => {
        for (const key in posts){
            post = posts[key]
            if(post.id == id){
                title.innerHTML = post.title;
                date.innerHTML = post.date;
                break;
            }
        }
    })

}

//populate with list of logs by pulling the list from the json
function populateBlogList(){

    let postperrow = 2

    getBlogList()
    .then((posts) => {
        console.log(posts)

        let postsContainer = document.getElementById("blogposts");

        let postRow = document.createElement("div");
        postRow.className = "flexbox";
        postsContainer.append(postRow);

        for (const key in posts){
            let post = posts[key];
            let card = createPostCard(post);
            postRow.append(card);

            if(postRow.childElementCount >= postperrow){
                postRow = document.createElement("div");
                postRow.className = "flexbox";
                postsContainer.append(postRow);
            }
        }

        if(postRow.childElementCount != 0){
            while(postRow.childElementCount < postperrow){
                let card = createPostCard(null);
                postRow.append(card);
            }
        }


    })

    //hide 'all posts' button
    var allpostsbutton = document.getElementById("allpostsbutton");
    allpostsbutton.style.display="none";
}

//load from url query
let logid = getQueryVariable("post")
if(logid){
    console.log("loading param from url");
    populateLogContent(logid);
}else{
    console.log("no log in url, populate list");
    populateBlogList();
}