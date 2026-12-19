Option Explicit

' ============================================================
' Главная функция: собирает Markdown из словаря данных,
' подставляя русские названия полей из mappings.
' ============================================================
Public Function DictToMarkdown(ByVal data As Object, _
                               Optional ByVal startLevel As Long = 2, _
                               Optional ByVal skipEmpty As Boolean = True) As String
    
    Dim const mappings As Object
    Dim described As Variant
    Dim lines As New Collection
    Dim i As Long, result As String

    Set mappings = GetMappings

    Set described = MappingsToDescribedDict(data, mappings, skipEmpty)
    RenderNode described, startLevel, lines

    For i = 1 To lines.Count
        If i > 1 Then result = result & vbLf
        result = result & lines(i)
    Next i
    DictToMarkdown = Trim$(result)
End Function

' ============================================================
' рекурсивно заменяет ключи на русские метки, чистит пустые,
' превращает Boolean в "Да"/"Нет".
' Возвращает Dictionary, Collection или примитивное значение.
' ============================================================
Public Function MappingsToDescribedDict(ByVal obj As Variant, _
                                        ByVal mappings As Object, _
                                        Optional ByVal skipEmpty As Boolean = True) As Variant
    Dim result As Object
    Dim key As Variant, item As Variant
    Dim converted As Variant
    Dim label As String
    Dim i As Long

    ' --- Словарь ---
    If TypeName(obj) = "Dictionary" Then
        Set result = CreateObject("Scripting.Dictionary")
        For Each key In obj.Keys
            converted = ConvertValue(obj(key), mappings, skipEmpty)

            If Not (skipEmpty And IsEmptyValue(converted)) Then
                If mappings.Exists(CStr(key)) Then
                    label = mappings(CStr(key))
                Else
                    label = CStr(key)   ' нет метки — оставляем имя поля
                End If
                If IsObject(converted) Then
                    Set result(label) = converted
                Else
                    result(label) = converted
                End If
            End If
        Next key
        Set MappingsToDescribedDict = result
        Exit Function
    End If

    ' --- Коллекция ---
    If TypeName(obj) = "Collection" Then
        Set result = CreateObject("Scripting.Dictionary") ' временно не нужен
        Dim coll As New Collection
        For Each item In obj
            converted = ConvertValue(item, mappings, skipEmpty)
            If Not (skipEmpty And IsEmptyValue(converted)) Then
                If IsObject(converted) Then
                    coll.Add converted
                Else
                    coll.Add converted
                End If
            End If
        Next item
        Set MappingsToDescribedDict = coll
        Exit Function
    End If

    ' --- Массив ---
    If IsArray(obj) Then
        Dim arrColl As New Collection
        For i = LBound(obj) To UBound(obj)
            converted = ConvertValue(obj(i), mappings, skipEmpty)
            If Not (skipEmpty And IsEmptyValue(converted)) Then
                If IsObject(converted) Then
                    arrColl.Add converted
                Else
                    arrColl.Add converted
                End If
            End If
        Next i
        Set MappingsToDescribedDict = arrColl
        Exit Function
    End If

    ' --- Boolean ---
    If VarType(obj) = vbBoolean Then
        If CBool(obj) Then
            MappingsToDescribedDict = "Да"
        Else
            MappingsToDescribedDict = "Нет"
        End If
        Exit Function
    End If

    ' --- Всё остальное ---
    MappingsToDescribedDict = obj
End Function

' ============================================================
' рекурсивный рендер.
' ============================================================
Private Sub RenderNode(ByVal node As Variant, ByVal currentLevel As Long, ByRef lines As Collection)
    Dim key As Variant, item As Variant
    Dim idx As Long

    If TypeName(node) = "Dictionary" Then
        For Each key In node.Keys
            If TypeName(node(key)) = "Collection" Then
                lines.Add vbLf & String$(IIf(currentLevel > 4, 4, currentLevel), "#") & " " & key
                RenderNode node(key), currentLevel + 1, lines
            ElseIf TypeName(node(key)) = "Dictionary" Then
                RenderNode node(key), currentLevel, lines
            Else
                If currentLevel = 2 Then
                    lines.Add "**" & key & ":** " & CStr(node(key))
                Else
                    lines.Add "- **" & key & ":** " & CStr(node(key))
                End If
            End If
        Next key

    ElseIf TypeName(node) = "Collection" Then
        idx = 0
        For Each item In node
            idx = idx + 1
            If TypeName(item) = "Dictionary" Then
                lines.Add vbLf & "**Запись #" & idx & "**"
                RenderNode item, currentLevel, lines
            Else
                lines.Add "- " & CStr(item)
            End If
        Next item
    End If
End Sub

' ============================================================
' Проверка на "пустоту": Null, Empty, пустая строка, пустой
' словарь, пустая коллекция.
' ============================================================
Private Function IsEmptyValue(ByVal v As Variant) As Boolean
    If IsNull(v) Or IsEmpty(v) Then
        IsEmptyValue = True
    ElseIf VarType(v) = vbString Then
        If Len(Trim$(CStr(v))) = 0 Then IsEmptyValue = True
    ElseIf IsObject(v) Then
        If TypeName(v) = "Dictionary" Or TypeName(v) = "Collection" Then
            If v.Count = 0 Then IsEmptyValue = True
        End If
    End If
End Function

Public Function GetMappings() As Object
    Dim d As Object
    Set d = CreateObject("Scripting.Dictionary")
    d("statusDate") = "Дата заполнения анкеты"
    d("positionName") = "Название должности"
    d("department") = "Название подразделения"
    d("lastName") = "Фамилия"
    d("firstName") = "Имя"
    d("midName") = "Отчество"
    d("hasNameChanged") = "Изменение имени"
    d("birthday") = "Дата рождения"
    d("birthplace") = "Место рождения"
    d("citizen") = "Гражданство"
    d("hasAdditionalCitizenship") = "Дополнительное гражданство"
    d("additionalCitizenship") = "Дополнительное гражданство"
    d("maritalStatus") = "Семейное положение"
    d("regAddress") = "Адрес регистрации"
    d("validAddress") = "Адрес проживания"
    d("contactPhone") = "Телефон"
    d("email") = "Email"
    d("inn") = "ИНН организации"
    d("snils") = "СНИЛС"
    d("passportSerial") = "Серия паспорта"
    d("passportNumber") = "Номер паспорта"
    d("passportIssueDate") = "Дата выдачи паспорта"
    d("passportIssuedBy") = "Кем выдан паспорт"
    d("education") = "Образование"
    d("hasJob") = "Есть опыт работы"
    d("noJobReason") = "Причина отсутствия опыта работы"
    d("experience") = "Опыт работы"
    d("nameWasChanged") = "История изменения имени"
    d("organizations") = "Участие в коммерческих организациях"
    d("educationType") = "Тип образования"
    d("institutionName") = "Название учебного заведения"
    d("beginYear") = "Год начала"
    d("endYear") = "Год окончания"
    d("specialty") = "Специальность"
    d("beginDate") = "Дата начала работы"
    d("endDate") = "Дата окончания работы"
    d("currentJob") = "Текущая работа"
    d("name") = "Название организации"
    d("address") = "Адрес организации"
    d("activityType") = "Сфера деятельности"
    d("position") = "Должность"
    d("possibilityContactEmployer") = "Возможность контакта с работодателем"
    d("fireReason") = "Причина увольнения"
    d("lastNameBeforeChange") = "Предыущая фамилия"
    d("firstNameBeforeChange") = "Предыдущее имя"
    d("midNameBeforeChange") = "Предыдущее отчество"
    d("changed") = "Год изменения"
    d("reason") = "Причина изменения"
    d("activity") = "Вид организации"
    Set GetMappings = d
End Function

' ============================================================
' Записывает текст в файл в кодировке UTF-8.
' ============================================================
Public Function SaveMarkdownToFile(ByVal mdText As String, _
                                   ByVal filePath As String)
    On Error GoTo ErrHandler

    Dim stream As Object
    Set stream = CreateObject("ADODB.Stream")

    With stream
        .Type = 2                 ' adTypeText
        .Charset = "UTF-8"
        .Open
        .WriteText mdText & vbLf
        .SaveToFile filePath, 2   ' adSaveCreateOverWrite
        .Close
    End With

    Exit Function

ErrHandler:
    MsgBox "Не удалось сохранить файл"
End Function

' Вспомогательная рекурсия (нужна, чтобы не терять объекты при передаче)
Private Function ConvertValue(ByVal value As Variant, _
                              ByVal mappings As Object, _
                              ByVal skipEmpty As Boolean) As Variant
    If IsObject(value) Then
        Set ConvertValue = MappingsToDescribedDict(value, mappings, skipEmpty)
    Else
        ConvertValue = MappingsToDescribedDict(value, mappings, skipEmpty)
    End If
End Function
