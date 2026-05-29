import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IPost } from 'src/app/models/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit, OnChanges{

  isineditmode : boolean = false
  @ViewChild('postform') postform !: NgForm
  @Output() emitnewobj :EventEmitter<IPost> = new EventEmitter<IPost>()
  @Output() emitupdatedobj :EventEmitter<IPost> = new EventEmitter<IPost>()
  @Input() geteditobj! :IPost
  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['geteditobj'].currentValue){
      this.isineditmode = true
      this.postform.form.patchValue(this.geteditobj)
    }
  }

  ngOnInit(): void {
  }

  Addpost() {
    if(this.postform.valid){
      let newobj : IPost = {
        ...this.postform.value, id : Date.now().toString()
      }
      this.emitnewobj.emit(newobj)
      this.postform.reset()
    }
  }

  onUpdate(){
    if(this.postform.valid){
      let updated_obj : IPost = {
        ...this.postform.value, id : this.geteditobj.id
      }
      this.emitupdatedobj.emit(updated_obj)
      this.postform.reset()
      this.isineditmode = false
    }
  }
}
