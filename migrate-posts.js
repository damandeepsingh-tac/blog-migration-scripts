const axios = require('axios');
const fs = require('fs');
const path = require('path');
const grayMatter = require('gray-matter');

const BASE_URL = 'http://localhost:3000';
const POSTS_API_ENDPOINT = `${BASE_URL}/api/posts`;
const MEDIA_API_ENDPOINT = `${BASE_URL}/api/media`;
const MARKDOWN_FOLDER_PATH = './output markdowns';

function extractMetadataFromMarkdown(content) {
    const matter = grayMatter(content);
    
    let title = matter.data.title;
    if (!title) {
        const headingMatch = content.match(/^#\s+([^\n]+)/m);
        if (headingMatch) {
            title = headingMatch[1];
        } else {
            title = 'Untitled Post';
        }
    }

    let description = matter.data.description;
    if (!description) {
        const cleanContent = content.replace(/^#+\s+[^\n]+\n*/m, '').trim();
        const firstParaMatch = cleanContent.match(/^([^\n]+)\n/);
        if (firstParaMatch) {
            description = firstParaMatch[1].substring(0, 150) + '...';
        } else {
            description = 'No description available';
        }
    }

    const category = matter.data.category || 'Uncategorized';
    
    let cover = matter.data.cover;
    if (!cover) {
        const imageMatch = content.match(/!\[.*?\]\((.*?)\)/);
        if (imageMatch) {
            cover = imageMatch[1];
        }
    }

    return {
        title,
        description,
        category,
        cover,
        ...matter.data
    };
}

async function createPost(postData) {
    try {
        console.log(`Creating post: ${postData.title}`);
        
        const response = await axios.post(POSTS_API_ENDPOINT, postData);
        
        if (response.status === 201 || response.status === 200) {
            console.log(`✓ Success: Post created - ${response.data.route}`);
            return response.data;
        } else {
            console.error(`✗ Error: ${response.status} - ${response.statusText}`);
            return null;
        }
    } catch (error) {
        console.error(`✗ Error creating post:`, error.response?.data || error.message);
        console.dir(error.response?.data.errors || error.message, { depth: null });
        return null;
    }
}

async function processMarkdownFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const metadata = extractMetadataFromMarkdown(content);
        
        const filename = path.basename(filePath);
        const route = filename.replace(/\.[^/.]+$/, '');
        
        const contentWithoutFrontmatter = content.replace(/^---\s*[\s\S]*?---\s*/, '').trim();
        
        let coverId = null;
        if (metadata.cover) {
            coverId = await findMediaByURL(metadata.cover);
        }
        
        const postData = {
            title: metadata.title,
            route: route,
            created: metadata.created || new Date().toISOString(),
            description: metadata.description,
            category: metadata.category,
            cover: coverId,
            markdownContent: contentWithoutFrontmatter,
        };
        
        return await createPost(postData);
    } catch (error) {
        console.error(`✗ Error processing file ${filePath}:`, error);
        return null;
    }
}

async function createPostFromFile(filePath) {
    if (!fs.existsSync(filePath)) {
        console.error(`✗ File not found: ${filePath}`);
        return null;
    }
    
    return await processMarkdownFile(filePath);
}

async function createPostsFromDirectory(directoryPath = MARKDOWN_FOLDER_PATH) {
    if (!fs.existsSync(directoryPath)) {
        console.error(`✗ Directory not found: ${directoryPath}`);
        return [];
    }
    
    const files = fs.readdirSync(directoryPath)
        .filter(file => file.endsWith('.md') || file.endsWith('.markdown'));
    
    const results = [];
    
    for (const file of files) {
        const filePath = path.join(directoryPath, file);
        const result = await processMarkdownFile(filePath);
        results.push({
            file: file,
            success: result !== null,
            data: result
        });
        
        await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    return results;
}

async function findMediaByURL(url) {
    try {
        const link=url.split('/')
        const filename=link.pop();
        const prefix=link.pop()
        console.log(filename)        
        console.log(prefix)
        const searchTerm=`${prefix}#${filename}`
        console.log(searchTerm)
        const response = await axios.get(`${MEDIA_API_ENDPOINT}?where[filename][equals]=${encodeURIComponent(searchTerm)}`);
        console.log(url)
        if (response.data.docs && response.data.docs.length > 0) {
            const media = response.data.docs[0];
            console.log(`✓ Found media:  -> ID: ${media.id}`);
            return media.id;
        } else {
            console.log(`⚠ Media not found: ${url}`);
            return null;
        }
    } catch (error) {
        console.error(`✗ Error searching for media:`, error.response?.data || error.message);
        return null;
    }
}

if (require.main === module) {
    createPostsFromDirectory()
        .then(results => {
            console.log('\n=== Processing Complete ===');
            console.log(`Total files: ${results.length}`);
            console.log(`Success: ${results.filter(r => r.success).length}`);
            console.log(`Failed: ${results.filter(r => !r.success).length}`);
            
            const failed = results.filter(r => !r.success);
            if (failed.length > 0) {
                console.log('\nFailed files:');
                failed.forEach(entry => console.log(`  - ${entry.file}`));
            }
        })
        .catch(error => {
            console.error('Fatal error:', error);
            process.exit(1);
        });
}

module.exports = {
    createPostsFromDirectory,
    createPostFromFile,
    extractMetadataFromMarkdown
};