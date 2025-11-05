'use client'
import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { EyeOff, MoreHorizontal, Trash2 } from 'lucide-react';
import { posts as initialPosts } from '@/lib/data';
import type { Post } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function PostTable() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const handleHide = (postId: string) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, status: 'Hidden' } : p));
  }
  
  const handleDelete = (postId: string) => {
    setPosts(posts.filter(p => p.id !== postId));
  }

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Post Management</CardTitle>
        <CardDescription>Review, flag, or delete posts.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Post</TableHead>
              <TableHead className="hidden sm:table-cell">Stats</TableHead>
              <TableHead className="hidden md:table-cell">Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.map((post) => {
              const avatar = PlaceHolderImages.find(p => p.id === post.ownerAvatarId);
              return (
                <TableRow key={post.id} className="hover:bg-accent/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="hidden h-10 w-10 sm:flex">
                        {avatar && <AvatarImage src={avatar.imageUrl} alt={post.owner} data-ai-hint={avatar.imageHint} />}
                        <AvatarFallback>{post.owner.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{post.owner}</p>
                        <p className="text-sm text-muted-foreground truncate max-w-[200px] sm:max-w-[300px]">
                          {post.caption}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="flex flex-col">
                      <span>{post.likes} Likes</span>
                      <span className="text-muted-foreground">{post.comments} Comments</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Badge 
                      variant={
                        post.status === 'Active' ? 'secondary' : 
                        post.status === 'Flagged' ? 'destructive' : 'outline'
                      }
                      className="bg-opacity-20"
                    >
                      {post.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => handleHide(post.id)}>
                          <EyeOff className="mr-2 h-4 w-4" />
                          Hide
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => handleDelete(post.id)}>
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
