import { Entity } from "./entity.js";

interface AnswerProps {
  content: string;
  authorId: string;
  questionId: string;
  createdBy: "student" | "instructor";
  isApproved: boolean;
}

export class Answer extends Entity<AnswerProps> {
  get content(): string {
    return this.props.content;
  }
  get authorId(): string {
    return this.props.authorId;
  }
  get questionId(): string {
    return this.props.questionId;
  }
  get createdBy(): "student" | "instructor" {
    return this.props.createdBy;
  }
  get isApproved(): boolean {
    return this.props.isApproved;
  }

  approve(): void {
    this.props.isApproved = true;
  }

  constructor(props: AnswerProps, id?: string) {
    super(props, id);
  }
}
