class User {
    constructor(name) {
        this.name = name;
    }

    update(news) {
        console.log(`${this.name} received news: ${news.title}`);
    }
}

class NewsAgency {
    constructor(title, content) {
        this.title = title;
        this.content = content;
    }
}

class NewsService {
    constructor() {
        this.subscribers = [];
        this.newsArticles = [];
    }

    subscribe(user) {
        this.subscribers.push(user);
        console.log(`${user.name} subscribed`);
    }

    unsubscribe(user) {
        this.subscribers = this.subscribers.filter(
            subscriber => subscriber !== user
        );

        console.log(`${user.name} unsubscribed`);
    }

    notifySubscribers(news) {
        this.subscribers.forEach(subscriber => {
            subscriber.update(news);
        });
    }

    publishNews(title, content) {
        const news = new NewsAgency(title, content);

        this.newsArticles.push(news);

        console.log(`\nNews Published: ${title}`);

        this.notifySubscribers(news);
    }
}




const newsService = new NewsService();

const abdullah = new User("Abdullah");
const zane = new User("Zane");

newsService.subscribe(abdullah);
newsService.subscribe(zane);

newsService.publishNews(
    "JavaScript 2026 Released",
    "New features added."
);

newsService.unsubscribe(zane);

newsService.publishNews(
    "Node.js Update",
    "Performance improvements."
);