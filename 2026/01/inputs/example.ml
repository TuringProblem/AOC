let read_file filename f = In_channel.with_open_text filename (fun ic -> 
  let rec loop() = 
    match In_channel.input_line ic with
    | Some line -> f (line ^ " hi"); loop ()  
    | None -> ()  
  in loop ())

let () = 
  read_file "big_input.txt" print_endline
