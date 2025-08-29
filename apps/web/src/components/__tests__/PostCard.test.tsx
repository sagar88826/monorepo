import { render, screen } from "@testing-library/react";
import { PostCard } from "../PostCard";

const mockPost = {
  id: "1",
  title: "Test Post",
  content: "This is a test post content",
  authorId: "user1",
  published: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

describe("PostCard", () => {
  it("renders post title and content", () => {
    render(<PostCard post={mockPost} />);

    expect(screen.getByText("Test Post")).toBeInTheDocument();
    expect(screen.getByText("This is a test post content")).toBeInTheDocument();
  });

  it("shows draft badge for unpublished posts", () => {
    const draftPost = { ...mockPost, published: false };
    render(<PostCard post={draftPost} />);

    expect(screen.getByText("Draft")).toBeInTheDocument();
  });

  it("shows action buttons when showActions is true", () => {
    render(<PostCard post={mockPost} showActions={true} />);

    expect(screen.getByText("Edit")).toBeInTheDocument();
    expect(screen.getByText("Delete")).toBeInTheDocument();
  });
});
