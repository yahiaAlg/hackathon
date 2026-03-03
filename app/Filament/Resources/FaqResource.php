<?php

namespace App\Filament\Resources;

use App\Filament\Resources\FaqResource\Pages;
use App\Models\Faq;
use Filament\Forms;
use Filament\Tables;
use Filament\Resources\Resource;
use Filament\Tables\Filters\Filter;
use Filament\Tables\Columns\TextColumn;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Tables\Actions\DeleteAction;
use Filament\Tables\Actions\Action;

class FaqResource extends Resource
{
    protected static ?string $model = Faq::class;

    protected static ?string $navigationIcon = 'heroicon-o-inbox';
    protected static ?string $navigationLabel = 'الرسائل المستلمة';
    protected static ?string $pluralLabel = 'الرسائل';
    protected static ?string $navigationGroup = 'إدارة المحتوى';

    public static function form(Forms\Form $form): Forms\Form
    {
        return $form
            ->schema([
                TextInput::make('name')
                    ->label('الاسم')
                    ->required()
                    ->disabled(), // Prevent editing

                TextInput::make('email')
                    ->label('البريد الإلكتروني')
                    ->required()
                    ->disabled(),

                Textarea::make('message')
                    ->label('الرسالة')
                    ->required()
                    ->disabled(), 
            ]);
    }

    public static function table(Tables\Table $table): Tables\Table
    {
        return $table
            ->columns([
                TextColumn::make('name')
                    ->label('الاسم')
                    ->searchable(),
                
                TextColumn::make('email')
                    ->label('البريد الإلكتروني')
                    ->searchable(),

                TextColumn::make('message')
                    ->label('الرسالة')
                    ->limit(50) // Show only first 50 characters
                    ->tooltip(fn ($record) => $record->message), // Full message on hover

                TextColumn::make('created_at')
                    ->label('تاريخ الإرسال')
                    ->dateTime('Y-m-d H:i')
                    ->sortable(),
            ])
            ->filters([
                Filter::make('created_at')
                    ->label('فلترة حسب التاريخ')
                    ->form([
                        Forms\Components\DatePicker::make('created_at')
                            ->label('التاريخ'),
                    ])
                    ->query(fn ($query, $data) => $query->when($data['created_at'], fn ($query, $date) => $query->whereDate('created_at', $date))),
            ])
            ->actions([

                Action::make('view')
                    ->label('عرض التفاصيل')
                    ->icon('heroicon-o-eye')
                    ->modalHeading('تفاصيل الرسالة')
                    ->modalContent(fn ($record) => view('filament.modal-content', ['record' => $record]))
                    ->modalSubmitAction(false),


                DeleteAction::make()
                    ->label('حذف')
                    ->requiresConfirmation()
                    ->modalHeading('تأكيد الحذف')
                    ->modalDescription('هل أنت متأكد من حذف هذه الرسالة؟'),
            ])
            ->defaultSort('created_at', 'desc'); // Newest messages first
    }

    public static function getRelations(): array
    {
        return [];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListFaqs::route('/'),
        ];
    }
}
