
    getBlogList("blog/")
    .then((posts) => {
        console.log(posts)

        let postsContainer = document.getElementById("blogposts");

        posts = posts.toReversed();
        if(posts.length >= 0){
            let post = posts[0];
            let card = createPostCard(post);
            postsContainer.append(card);
        }

        if(posts.length >= 1){
            let post = posts[1];
            let card = createPostCard(post);
            postsContainer.append(card);
        }
    })