import { Entity } from "./entity.js";

interface QuestionProps {
  title: string;
  content: string;
  authorId: string;
}

export class Question extends Entity<QuestionProps> {
  get title(): string {
    return this.props.title;
  }
  get content(): string {
    return this.props.content;
  }
  get authorId(): string {
    return this.props.authorId;
  }

  constructor(props: QuestionProps, id?: string) {
    super(props, id);
  }
}
