export function formatTagLabel(tag: string) {
    return tag.replace(
        /([a-zà-öø-ÿ])([A-Z])/g,
        "$1 $2",
    );
}