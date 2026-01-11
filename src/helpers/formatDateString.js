function formatDateString(dateCreated) {
    const date = new Date(dateCreated);
    return date.toLocaleDateString('nl-NL', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

export default formatDateString;