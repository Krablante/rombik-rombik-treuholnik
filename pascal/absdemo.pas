program PascalAbs;
uses DosConsole;

var
  x: LongInt;

begin
  if ReadInteger(x) then
    WriteResult(x, Abs(NativeInt(x)));
end.
