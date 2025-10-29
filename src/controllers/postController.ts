import { Request, Response } from 'express';
import { AppDataSource } from '../database/dataSource';
import { Post } from '../entities/Post';
import { User } from '../entities/User';

const postRepository = AppDataSource.getRepository(Post);
const userRepository = AppDataSource.getRepository(User);

// Get all posts
export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await postRepository.find({
      relations: ['author']
    });
    res.json({
      success: true,
      data: posts,
      count: posts.length
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching posts'
    });
  }
};

// Get post by ID
export const getPostById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const post = await postRepository.findOne({
      where: { id },
      relations: ['author']
    });
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }
    
    res.json({
      success: true,
      data: post
    });
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching post'
    });
  }
};

// Create new post
export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, content, authorId } = req.body;
    
    if (!title || !content || !authorId) {
      return res.status(400).json({
        success: false,
        message: 'Title, content, and authorId are required'
      });
    }
    
    // Check if author exists
    const author = await userRepository.findOne({ where: { id: authorId } });
    if (!author) {
      return res.status(404).json({
        success: false,
        message: 'Author not found'
      });
    }
    
    const newPost = postRepository.create({ title, content, authorId });
    const savedPost = await postRepository.save(newPost);
    
    // Fetch the post with author relation
    const postWithAuthor = await postRepository.findOne({
      where: { id: savedPost.id },
      relations: ['author']
    });
    
    res.status(201).json({
      success: true,
      data: postWithAuthor
    });
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating post'
    });
  }
};


