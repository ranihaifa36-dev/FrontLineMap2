// Kiryat Eliezer Empire - Push Notification Service Worker

self.addEventListener("push", event => {
    let payload = {};

    try {
        payload = event.data ? event.data.json() : {};
    } catch (error) {
        payload = {
            title: "Kiryat Eliezer Empire",
            body: event.data ? event.data.text() : "A new article has been published."
        };
    }

    const title = payload.title || "Kiryat Eliezer Empire";
    const options = {
        body: payload.body || "A new article has been published.",
        icon: payload.icon || "/favicon.png",
        badge: payload.badge || "/favicon.png",
        tag: payload.tag || "kiryat-empire-new-article",
        renotify: false,
        data: {
            url: payload.url || "/"
        }
    };

    event.waitUntil(
        self.registration.showNotification(title, options)
    );
});

self.addEventListener("notificationclick", event => {
    event.notification.close();

    const targetUrl = new URL(
        event.notification.data && event.notification.data.url
            ? event.notification.data.url
            : "/",
        self.location.origin
    );

    // Never let a push payload navigate users to an external website.
    if (targetUrl.origin !== self.location.origin) {
        return;
    }

    event.waitUntil(
        clients.matchAll({
            type: "window",
            includeUncontrolled: true
        }).then(windowClients => {
            for (const client of windowClients) {
                if (new URL(client.url).origin === self.location.origin) {
                    return client.navigate(targetUrl.href).then(() => client.focus());
                }
            }

            return clients.openWindow(targetUrl.href);
        })
    );
});
