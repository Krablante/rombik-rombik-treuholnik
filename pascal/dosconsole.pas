unit DosConsole;

interface

function ReadInteger(out Number: LongInt): Boolean;
procedure WriteResult(Number: LongInt; Magnitude: NativeInt);

implementation

uses SysUtils, Web;

function IsDecimal(const Text: String): Boolean;
var
  First, I: Integer;
begin
  if Text = '' then Exit(False);
  First := 1;
  if Text[First] in ['+', '-'] then Inc(First);
  if First > Length(Text) then Exit(False);
  for I := First to Length(Text) do
    if not (Text[I] in ['0'..'9']) then Exit(False);
  Result := True;
end;

function ReadInteger(out Number: LongInt): Boolean;
var
  Field: TJSHTMLInputElement;
  Text: String;
  Message: String;
begin
  Field := TJSHTMLInputElement(Document.GetElementById('number'));
  Text := Trim(Field.Value);
  Message := '';
  if not IsDecimal(Text) then
    Message := 'Введите целое число.'
  else if not TryStrToInt(Text, Number) then
    Message := 'От −2147483648 до 2147483647.';

  Result := Message = '';
  Document.GetElementById('number-error').TextContent := Message;
  if Result then
    Field.RemoveAttribute('aria-invalid')
  else
  begin
    Field.SetAttribute('aria-invalid', 'true');
    Document.GetElementById('expression').TextContent := '';
    Document.GetElementById('result').TextContent := '';
  end;
end;

procedure WriteResult(Number: LongInt; Magnitude: NativeInt);
begin
  Document.GetElementById('expression').TextContent := 'Abs(' + IntToStr(Number) + ') =';
  Document.GetElementById('result').TextContent := IntToStr(Magnitude);
end;

end.
