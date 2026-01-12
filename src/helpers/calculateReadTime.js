function calculateReadTime(blogpost) {
    const totalWords = blogpost.split(' ');
    const readTime = Math.round(totalWords.length / 100 * 0.3)
    return readTime;
}

export default calculateReadTime;
