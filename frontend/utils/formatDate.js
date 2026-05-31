export function formatDate(date, format = "MMM dd, yyyy") {
    const d = new Date(date);

    const options = {
        MMM: d.toLocaleString("default", { month: "short" }),
        dd: String(d.getDate()).padStart(2, "0"),
        yyyy: d.getFullYear(),
        MM: String(d.getMonth() + 1).padStart(2, "0"),
        HH: String(d.getHours()).padStart(2, "0"),
        mm: String(d.getMinutes()).padStart(2, "0"),
        ss: String(d.getSeconds()).padStart(2, "0"),
    };

    return format.replace(
        /MMM|dd|yyyy|MM|HH|mm|ss/g,
        (match) => options[match]
    );
}


export function getRelativeTime(date) {
    const d = new Date(date);
    const now = new Date();
    const diff = now.getTime() - d.getTime();

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    if (days < 30) return `${Math.floor(days / 7)}w ago`;
    if (days < 365) return `${Math.floor(days / 30)}mo ago`;
    
    return `${Math.floor(days / 365)}y ago`;
}

export default formatDate;
