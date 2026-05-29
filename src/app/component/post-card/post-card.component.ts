import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IPost } from 'src/app/models/post';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {

  @Input() postdata!:Array<IPost>
  @Output() emitremoveid : EventEmitter<string> = new EventEmitter<string>()
  @Output() emitedipost : EventEmitter<IPost> = new EventEmitter<IPost>()
  constructor(
    private matdilog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackbyfun(index : number, post : IPost){
    return post.id
  }

  onRemove(id :string){
    this.matdilog.open(GetconfirmComponent, {
      width: '500px',
      disableClose:true,
      data: `Are you sure do you want to remove this post whos id is ${id}`
    }).afterClosed().subscribe({
      next: res => {
        if(res){
          this.emitremoveid.emit(id)
        }
      }
    })
  }

  onEdit(post :IPost){
    this.emitedipost.emit(post)
  }
}
